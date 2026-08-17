"use client"

import { useCrosswordGame } from "@/hooks/use-crossword-game"
import { GameHeader } from "@/components/game-header"
import { AnswerGrid } from "@/components/answer-grid"
import { LetterBank } from "@/components/letter-bank"
import { IntroScreen } from "@/components/intro-screen"
import { LevelCompleteOverlay } from "@/components/level-complete-overlay"
import { GameOverScreen } from "@/components/game-over-screen"
import { FinalSummaryScreen } from "@/components/final-summary-screen"

export function CrosswordGame() {
  const game = useCrosswordGame()

  if (game.phase === "intro") {
    return (
      <main className="flex min-h-dvh flex-col">
        <IntroScreen bestScore={game.bestScore} onStart={game.startGame} />
      </main>
    )
  }

  if (game.phase === "game-over") {
    return (
      <main className="flex min-h-dvh flex-col">
        <GameOverScreen
          levelReached={game.levelIndex + 1}
          score={game.score}
          bestScore={game.bestScore}
          onRestart={game.restartGame}
        />
      </main>
    )
  }

  if (game.phase === "finished") {
    return (
      <main className="flex min-h-dvh flex-col">
        <FinalSummaryScreen
          score={game.score}
          bestScore={game.bestScore}
          livesLeft={game.lives}
          totalHintsUsed={game.totalHintsUsed}
          totalWrongAttempts={game.totalWrongAttempts}
          onRestart={game.restartGame}
        />
      </main>
    )
  }

  return (
    <main className="relative flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-5 py-6 sm:py-10">
        <GameHeader levelIndex={game.levelIndex} totalLevels={game.totalLevels} score={game.score} lives={game.lives} />

        <section aria-label="Crossword grid" className="flex flex-1 items-center justify-center py-2">
          <AnswerGrid layout={game.layout} displayRows={game.displayRows} feedback={game.feedback} />
        </section>

        <LetterBank
          theme={game.level.theme}
          solvedByPct={game.solvedByPct}
          wordsFound={game.solvedWords.size}
          wordsTotal={game.level.words.length}
          bank={game.bank}
          tappedIds={game.tappedIds}
          spelledWord={game.spelledWord}
          hintsLeft={game.hintsLeft}
          feedback={game.feedback}
          onTapTile={game.tapTile}
          onBackspace={game.backspace}
          onShuffle={game.shuffleBank}
          onCheck={game.checkInput}
          onHint={game.useHint}
        />
      </div>

      {game.phase === "level-complete" && (
        <LevelCompleteOverlay
          levelNumber={game.levelIndex + 1}
          points={game.lastWordPoints}
          theme={game.level.theme}
          words={game.level.words}
          onContinue={game.goToNextLevel}
        />
      )}
    </main>
  )
}
