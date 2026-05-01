"use client"

import { useState, useEffect, useCallback } from "react"
import confetti from "canvas-confetti"
import { ScanningScreen } from "@/components/scanning-screen"
import { QuestionScreen } from "@/components/question-screen"
import { GiftsScreen } from "@/components/gifts-screen"
import { CelebrationScreen } from "@/components/celebration-screen"

type Stage = "scanning" | "question1" | "question2" | "gifts" | "celebration"

export default function BirthdayPage() {
  const [stage, setStage] = useState<Stage>("scanning")
  const [giftsOpened, setGiftsOpened] = useState<boolean[]>([false, false, false])

  const triggerConfetti = useCallback(() => {
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#ff69b4", "#ffd700", "#ff6b6b", "#4ecdc4", "#a855f7"],
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#ff69b4", "#ffd700", "#ff6b6b", "#4ecdc4", "#a855f7"],
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()
  }, [])

  const handleScanComplete = () => {
    setTimeout(() => {
      setStage("question1")
    }, 4000)
  }

  const handleQuestion1Yes = () => {
    triggerConfetti()
    setTimeout(() => {
      setStage("question2")
    }, 1000)
  }

  const handleQuestion2Yes = () => {
    triggerConfetti()
    setTimeout(() => {
      setStage("gifts")
    }, 4000)
  }

  const handleGiftOpen = (index: number) => {
    const newGiftsOpened = [...giftsOpened]
    newGiftsOpened[index] = true
    setGiftsOpened(newGiftsOpened)

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff69b4", "#ffd700", "#ff6b6b", "#4ecdc4", "#a855f7"],
    })

    if (newGiftsOpened.every(Boolean)) {
      setTimeout(() => {
        setStage("celebration")
        triggerConfetti()
      }, 4000)
    }
  }

  useEffect(() => {
    if (stage === "celebration") {
      triggerConfetti()
    }
  }, [stage, triggerConfetti])

  return (
    <main className="min-h-screen flex items-center justify-center p-4 overflow-hidden">
      {stage === "scanning" && <ScanningScreen onComplete={handleScanComplete} />}
      
      {stage === "question1" && (
        <QuestionScreen
          question="Do you love me?"
          onYes={handleQuestion1Yes}
        />
      )}
      
      {stage === "question2" && (
        <QuestionScreen
          question="Are you excited for today?"
          onYes={handleQuestion2Yes}
        />
      )}
      
      {stage === "gifts" && (
        <GiftsScreen giftsOpened={giftsOpened} onGiftOpen={handleGiftOpen} />
      )}
      
      {stage === "celebration" && <CelebrationScreen />}
    </main>
  )
}
