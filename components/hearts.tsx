import { Heart } from "lucide-react"
import { STARTING_LIVES } from "@/lib/puzzles"
import { cn } from "@/lib/utils"

export function Hearts({ lives }: { lives: number }) {
  return (
    <div className="flex items-center gap-1" role="status" aria-label={`${lives} lives remaining`}>
      {Array.from({ length: STARTING_LIVES }).map((_, i) => (
        <Heart
          key={i}
          className={cn(
            "size-5 transition-colors duration-300",
            i < lives ? "fill-accent text-accent" : "fill-transparent text-muted-foreground/40",
          )}
        />
      ))}
    </div>
  )
}
