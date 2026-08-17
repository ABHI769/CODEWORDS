export function LevelProgressBar({ levelIndex, totalLevels }: { levelIndex: number; totalLevels: number }) {
  const pct = ((levelIndex + 1) / totalLevels) * 100

  return (
    <div className="flex w-full items-center gap-3">
      <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
        {String(levelIndex + 1).padStart(2, "0")}/{totalLevels}
      </span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={levelIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalLevels}
          aria-label="Level progress"
        />
      </div>
    </div>
  )
}
