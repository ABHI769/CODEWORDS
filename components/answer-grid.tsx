"use client"

import type { CrosswordLayout } from "@/lib/crossword-generator"
import type { DisplayCell } from "@/hooks/use-crossword-game"
import { cn } from "@/lib/utils"

type AnswerGridProps = {
  layout: CrosswordLayout
  displayRows: (DisplayCell | null)[][]
  feedback: "idle" | "wrong" | "correct"
}

export function AnswerGrid({ layout, displayRows, feedback }: AnswerGridProps) {
  const cellSize = layout.width >= 9 || layout.height >= 9 ? "size-8 text-sm sm:size-9" : "size-9 text-base sm:size-11 sm:text-lg"

  return (
    <div
      className={cn("flex items-center justify-center", feedback === "wrong" && "animate-[shake_0.4s_ease-in-out]")}
      role="group"
      aria-label="Crossword grid"
    >
      <div
        className="grid gap-1 sm:gap-1.5"
        style={{
          gridTemplateColumns: `repeat(${layout.width}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${layout.height}, minmax(0, 1fr))`,
        }}
      >
        {displayRows.map((row, r) =>
          row.map((cell, c) => {
            if (!cell) {
              return <div key={`${r}-${c}`} className={cn(cellSize, "shrink-0")} aria-hidden="true" />
            }
            return (
              <div
                key={`${r}-${c}`}
                className={cn(
                  cellSize,
                  "flex shrink-0 items-center justify-center rounded-md border-2 font-mono font-bold uppercase transition-colors duration-200",
                  cell.state === "empty" && "border-border bg-card text-transparent",
                  cell.state === "hint" && "border-primary/60 bg-primary/15 text-primary",
                  cell.state === "solved" && "border-success/70 bg-success/15 text-success",
                )}
                aria-label={cell.state === "empty" ? "Blank letter" : `Letter ${cell.letter}`}
              >
                {cell.state === "empty" ? "•" : cell.letter}
              </div>
            )
          }),
        )}
      </div>
    </div>
  )
}
