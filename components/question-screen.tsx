"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

interface QuestionScreenProps {
  question: string
  onYes: () => void
}

export function QuestionScreen({ question, onYes }: QuestionScreenProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [escapeCount, setEscapeCount] = useState(0)
  const [showMessage, setShowMessage] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const escapeMessages = [
    "Haha nice try!",
    "You can't click me!",
    "Keep trying!",
    "Never gonna catch me!",
    "Just say YES!",
    "I'm too fast!",
    "Give up already!",
  ]

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return

    const container = containerRef.current.getBoundingClientRect()
    const button = noButtonRef.current.getBoundingClientRect()

    const maxX = container.width - button.width - 20
    const maxY = container.height - button.height - 20

    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - maxY / 2

    setNoButtonPosition({ x: newX, y: newY })
    setEscapeCount((prev) => prev + 1)
    setShowMessage(true)
    setTimeout(() => setShowMessage(false), 1000)
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-lg h-[400px] flex flex-col items-center justify-center gap-8"
    >
      <div className="text-center space-y-4">
        <Heart className="w-16 h-16 mx-auto text-primary animate-pulse" />
        <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
          {question}
        </h1>
      </div>

      <div className="relative flex gap-8 items-center justify-center w-full">
        <Button
          size="lg"
          className="text-xl px-10 py-6 bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg hover:scale-105 transition-transform"
          onClick={onYes}
        >
          Yes!
        </Button>

        <Button
          ref={noButtonRef}
          size="lg"
          variant="destructive"
          className="text-xl px-10 py-6 font-bold shadow-lg transition-all duration-200 ease-out absolute"
          style={{
            transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px)`,
            right: "0",
          }}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
        >
          No
        </Button>
      </div>

      {showMessage && (
        <p className="absolute bottom-16 text-lg font-semibold text-primary animate-bounce">
          {escapeMessages[escapeCount % escapeMessages.length]}
        </p>
      )}

      <p className="absolute bottom-4 text-sm text-muted-foreground italic">
        {"ma t7wlich tenzli 3l No 😏"}
      </p>
    </div>
  )
}
