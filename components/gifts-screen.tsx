"use client"

import { useState } from "react"
import { Gift, Sparkles, Heart, Cake } from "lucide-react"
import confetti from "canvas-confetti"

interface GiftsScreenProps {
  giftsOpened: boolean[]
  onGiftOpen: (index: number) => void
}

export function GiftsScreen({ giftsOpened, onGiftOpen }: GiftsScreenProps) {
  const [candlesBlown, setCandlesBlown] = useState(false)

  const handleBlowCandles = () => {
    if (!candlesBlown) {
      setCandlesBlown(true)
      // Celebration confetti when candles are blown
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#fbbf24', '#a78bfa']
      })
    }
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Pick Your Gifts!
        </h1>
        <p className="text-muted-foreground">
          Click on each gift to reveal your surprise
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-4">
        {/* Gift 1 - Sweet Message */}
        <button
          onClick={() => !giftsOpened[0] && onGiftOpen(0)}
          disabled={giftsOpened[0]}
          className={`relative group transition-all duration-500 ${
            giftsOpened[0] ? "" : "hover:scale-105 cursor-pointer"
          }`}
        >
          {!giftsOpened[0] ? (
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 shadow-xl flex flex-col items-center gap-4 min-h-[200px] justify-center">
              <div className="relative">
                <Gift className="w-20 h-20 text-primary-foreground" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-accent-foreground font-bold">?</span>
                </div>
              </div>
              <p className="text-primary-foreground font-semibold">Gift #1</p>
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ) : (
            <div className="bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl p-6 shadow-xl flex flex-col items-center gap-4 min-h-[200px] animate-in zoom-in-50 duration-500">
              <Heart className="w-12 h-12 text-white" />
              <h3 className="text-xl font-bold text-white">Sweet Message</h3>
              <p className="text-white/90 text-center text-sm leading-relaxed">
                You are the most amazing friend anyone could ask for. Your smile lights up every room, and your kindness knows no bounds!
              </p>
            </div>
          )}
        </button>

        {/* Gift 2 - Chocolate Cake with Candles */}
        <button
          onClick={() => {
            if (!giftsOpened[1]) {
              onGiftOpen(1)
            }
          }}
          disabled={giftsOpened[1]}
          className={`relative group transition-all duration-500 ${
            giftsOpened[1] ? "" : "hover:scale-105 cursor-pointer"
          }`}
        >
          {!giftsOpened[1] ? (
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 shadow-xl flex flex-col items-center gap-4 min-h-[200px] justify-center">
              <div className="relative">
                <Gift className="w-20 h-20 text-primary-foreground" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-accent-foreground font-bold">?</span>
                </div>
              </div>
              <p className="text-primary-foreground font-semibold">Gift #2</p>
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ) : (
            <div 
              onClick={handleBlowCandles}
              className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl p-6 shadow-xl flex flex-col items-center gap-3 min-h-[200px] animate-in zoom-in-50 duration-500 cursor-pointer border-2 border-amber-200"
            >
              {/* Chocolate Cake */}
              <div className="relative mt-6">
                {/* Cake layers */}
                <div className="w-28 h-20 bg-gradient-to-b from-amber-800 to-amber-950 rounded-lg relative shadow-lg">
                  {/* Chocolate frosting drips */}
                  <div className="absolute -top-3 left-0 right-0 h-5 bg-gradient-to-b from-amber-700 to-amber-800 rounded-t-lg" />
                  <div className="absolute top-2 left-2 w-4 h-5 bg-amber-700 rounded-b-full" />
                  <div className="absolute top-2 left-10 w-3 h-6 bg-amber-700 rounded-b-full" />
                  <div className="absolute top-2 right-5 w-4 h-4 bg-amber-700 rounded-b-full" />
                  <div className="absolute top-2 right-1 w-3 h-5 bg-amber-700 rounded-b-full" />
                  {/* Cake plate */}
                  <div className="absolute -bottom-2 -left-2 -right-2 h-3 bg-white rounded-full shadow border border-gray-200" />
                </div>
                
                {/* Candles */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex flex-col items-center">
                      {/* Flame - only show if not blown */}
                      {!candlesBlown && (
                        <div 
                          className="w-3 h-5 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full animate-pulse shadow-lg shadow-orange-400/50" 
                          style={{ animationDelay: `${i * 0.15}s` }} 
                        />
                      )}
                      {/* Smoke when blown */}
                      {candlesBlown && (
                        <div className="w-2 h-4 bg-gray-400/60 rounded-full animate-pulse" />
                      )}
                      {/* Candle stick */}
                      <div className="w-2 h-6 bg-gradient-to-b from-pink-400 to-pink-500 rounded shadow" />
                    </div>
                  ))}
                </div>
              </div>
              
              <Cake className="w-10 h-10 text-amber-800 mt-4" />
              <h3 className="text-lg font-bold text-amber-900">
                {candlesBlown ? "Happy Birthday!" : "Blow the candles!"}
              </h3>
              <p className="text-amber-800 text-center text-xs">
                {candlesBlown ? "Your wish will come true!" : "(click on screen)"}
              </p>
            </div>
          )}
        </button>

        {/* Gift 3 - Special Message */}
        <button
          onClick={() => !giftsOpened[2] && onGiftOpen(2)}
          disabled={giftsOpened[2]}
          className={`relative group transition-all duration-500 ${
            giftsOpened[2] ? "" : "hover:scale-105 cursor-pointer"
          }`}
        >
          {!giftsOpened[2] ? (
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 shadow-xl flex flex-col items-center gap-4 min-h-[200px] justify-center">
              <div className="relative">
                <Gift className="w-20 h-20 text-primary-foreground" />
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-accent-foreground font-bold">?</span>
                </div>
              </div>
              <p className="text-primary-foreground font-semibold">Gift #3</p>
              <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ) : (
            <div className="bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl p-6 shadow-xl flex flex-col items-center gap-4 min-h-[200px] animate-in zoom-in-50 duration-500">
              <Sparkles className="w-12 h-12 text-white" />
              <h3 className="text-xl font-bold text-white">Special Gift</h3>
              <p className="text-white/90 text-center text-sm leading-relaxed" dir="auto">
                hethi el cadeau ta t3rfihe ki net9alou
              </p>
            </div>
          )}
        </button>
      </div>

      <div className="flex gap-2">
        {giftsOpened.map((opened, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              opened ? "bg-primary scale-125" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
