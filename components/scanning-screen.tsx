"use client"

import { useState, useEffect } from "react"
import { Fingerprint, CheckCircle2, Sparkles } from "lucide-react"

interface ScanningScreenProps {
  onComplete: () => void
}

const scanMessages = [
  "Initializing birthday protocol...",
  "Scanning for birthday vibes...",
  "Detecting levels of amazingness...",
  "Checking if you're Two...",
  "Verifying best friend status...",
  "Analyzing cuteness levels...",
  "MATCH FOUND!",
]

export function ScanningScreen({ onComplete }: ScanningScreenProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [scanComplete, setScanComplete] = useState(false)
  const [showVerified, setShowVerified] = useState(false)

  useEffect(() => {
    if (currentMessageIndex < scanMessages.length - 1) {
      const timer = setTimeout(() => {
        setCurrentMessageIndex((prev) => prev + 1)
      }, 1200)
      return () => clearTimeout(timer)
    } else {
      setTimeout(() => setScanComplete(true), 800)
      setTimeout(() => setShowVerified(true), 1500)
      setTimeout(() => onComplete(), 3000)
    }
  }, [currentMessageIndex, onComplete])

  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="relative">
        <div
          className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-500 ${
            scanComplete
              ? "bg-green-100 border-4 border-green-500"
              : "bg-primary/10 border-4 border-primary animate-pulse"
          }`}
        >
          {scanComplete ? (
            <CheckCircle2 className="w-20 h-20 text-green-500 animate-bounce" />
          ) : (
            <Fingerprint className="w-20 h-20 text-primary animate-pulse" />
          )}
        </div>
        
        {!scanComplete && (
          <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-ping" />
        )}
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          {scanComplete ? "Identity Verified!" : "Scanning..."}
        </h1>
        
        <p className="text-lg text-muted-foreground min-h-[28px] transition-all">
          {scanMessages[currentMessageIndex]}
        </p>

        {showVerified && (
          <div className="flex items-center justify-center gap-2 text-xl font-semibold text-primary animate-bounce">
            <Sparkles className="w-6 h-6" />
            <span>Welcome, Two!</span>
            <Sparkles className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        {scanMessages.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index <= currentMessageIndex
                ? "bg-primary scale-110"
                : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
