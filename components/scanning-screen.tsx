"use client"

import { useState, useEffect } from "react"
import { Fingerprint, CheckCircle2, Sparkles, Heart, Infinity } from "lucide-react"

interface ScanningScreenProps {
  onComplete: () => void
}

interface ScanResult {
  label: string
  value: string
  isInfinity: boolean
}

const scanResults: ScanResult[] = [
  { label: "Checking cuteness", value: "∞", isInfinity: true },
  { label: "Checking beauty", value: "∞", isInfinity: true },
  { label: "Checking my love for her", value: "∞", isInfinity: true },
]

export function ScanningScreen({ onComplete }: ScanningScreenProps) {
  const [currentScanIndex, setCurrentScanIndex] = useState(-1)
  const [scanComplete, setScanComplete] = useState(false)
  const [showVerified, setShowVerified] = useState(false)

  useEffect(() => {
    // Start scanning after a short delay
    const startTimer = setTimeout(() => {
      setCurrentScanIndex(0)
    }, 1000)

    return () => clearTimeout(startTimer)
  }, [])

  useEffect(() => {
    if (currentScanIndex >= 0 && currentScanIndex < scanResults.length) {
      const timer = setTimeout(() => {
        setCurrentScanIndex((prev) => prev + 1)
      }, 1500)
      return () => clearTimeout(timer)
    } else if (currentScanIndex >= scanResults.length) {
      setTimeout(() => setScanComplete(true), 800)
      setTimeout(() => setShowVerified(true), 1500)
      setTimeout(() => onComplete(), 4000)
    }
  }, [currentScanIndex, onComplete])

  return (
    <div className="flex flex-col items-center gap-8 text-center px-4">
      <div className="relative">
        <div
          className={`w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center transition-all duration-500 ${
            scanComplete
              ? "bg-green-100 border-4 border-green-500"
              : "bg-primary/10 border-4 border-primary animate-pulse"
          }`}
        >
          {scanComplete ? (
            <CheckCircle2 className="w-16 h-16 md:w-20 md:h-20 text-green-500 animate-bounce" />
          ) : (
            <Fingerprint className="w-16 h-16 md:w-20 md:h-20 text-primary animate-pulse" />
          )}
        </div>
        
        {!scanComplete && (
          <div className="absolute inset-0 rounded-full border-4 border-primary/30 animate-ping" />
        )}
      </div>

      <div className="space-y-4">
        <h1 className="text-2xl md:text-4xl font-bold text-foreground">
          {scanComplete ? "Identity Verified!" : "Scanning Hedil..."}
        </h1>
        
        <div className="space-y-3 min-h-[180px]">
          {scanResults.map((result, index) => (
            <div
              key={result.label}
              className={`flex items-center justify-center gap-3 transition-all duration-500 ${
                index <= currentScanIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="text-base md:text-lg text-muted-foreground">{result.label}</span>
              <span className="text-lg md:text-xl font-bold">=</span>
              <div className="flex items-center gap-1">
                <Infinity className="w-8 h-8 md:w-10 md:h-10 text-primary animate-pulse" />
                <Heart className="w-5 h-5 text-pink-500 animate-bounce" />
              </div>
            </div>
          ))}
        </div>

        {showVerified && (
          <div className="flex items-center justify-center gap-2 text-xl md:text-2xl font-semibold text-primary animate-bounce">
            <Sparkles className="w-6 h-6" />
            <span>Welcome, Hedil!</span>
            <Sparkles className="w-6 h-6" />
          </div>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index <= currentScanIndex
                ? "bg-primary scale-110"
                : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
