"use client"

import { useEffect, useRef } from "react"
import { Cake, Heart, PartyPopper, Sparkles, Star, Gift, Volume2, VolumeX } from "lucide-react"
import confetti from "canvas-confetti"
import { useState } from "react"

export function CelebrationScreen() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isMuted, setIsMuted] = useState(false)

  // Play birthday song on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked, user can unmute manually
      })
    }
  }, [])

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted
      setIsMuted(!isMuted)
    }
  }

  // Fireworks effect
  useEffect(() => {
    const duration = 5000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        clearInterval(interval)
        return
      }

      const particleCount = 50 * (timeLeft / duration)
      
      // Fireworks from different positions
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#f472b6', '#fbbf24', '#a78bfa', '#34d399', '#60a5fa']
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#f472b6', '#fbbf24', '#a78bfa', '#34d399', '#60a5fa']
      })
    }, 250)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center gap-6 text-center px-4 py-8 max-w-2xl mx-auto relative">
      {/* Birthday Song - Instrumental */}
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_c9cb50c830.mp3"
      />

      {/* Mute/Unmute Button */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-50 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-110 transition-transform"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>
      {/* Floating Balloons Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <Balloon key={i} index={i} />
        ))}
      </div>

      {/* Birthday Decorations Banner */}
      <div className="flex items-center justify-center gap-2 flex-wrap relative z-10">
        <PartyPopper className="w-8 h-8 md:w-10 md:h-10 text-amber-500 animate-bounce" />
        <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-pink-500 animate-spin" style={{ animationDuration: '3s' }} />
        <Gift className="w-8 h-8 md:w-10 md:h-10 text-purple-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
        <Star className="w-6 h-6 md:w-8 md:h-8 text-amber-400 animate-pulse" />
        <PartyPopper className="w-8 h-8 md:w-10 md:h-10 text-pink-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
      </div>

      {/* Cake */}
      <div className="relative z-10">
        <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-b from-pink-200 to-pink-300 rounded-t-full rounded-b-3xl flex items-end justify-center pb-4 shadow-lg">
          <Cake className="w-16 h-16 md:w-20 md:h-20 text-pink-600" />
        </div>
        {/* Candles */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex gap-2">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
              <div className="w-1 h-6 bg-pink-400 rounded" />
            </div>
          ))}
        </div>
        <Sparkles className="absolute -top-2 -right-4 w-6 h-6 text-amber-400 animate-spin" style={{ animationDuration: '2s' }} />
        <Sparkles className="absolute -top-2 -left-4 w-6 h-6 text-amber-400 animate-spin" style={{ animationDuration: '2.5s' }} />
      </div>

      {/* Main Title */}
      <div className="space-y-2 relative z-10">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground animate-pulse text-balance">
          Happy Birthday to you Hedil
        </h1>
        <p className="text-xl md:text-2xl text-primary font-semibold">
          No one like you
        </p>
      </div>

      {/* Floating Hearts and Stars */}
      <div className="flex gap-3 items-center justify-center flex-wrap relative z-10">
        <FloatingIcon>
          <Heart className="w-6 h-6 md:w-8 md:h-8 text-pink-500 fill-pink-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.2}>
          <Star className="w-6 h-6 md:w-8 md:h-8 text-amber-500 fill-amber-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.4}>
          <Heart className="w-6 h-6 md:w-8 md:h-8 text-red-500 fill-red-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.6}>
          <Star className="w-6 h-6 md:w-8 md:h-8 text-amber-400 fill-amber-400" />
        </FloatingIcon>
        <FloatingIcon delay={0.8}>
          <Heart className="w-6 h-6 md:w-8 md:h-8 text-pink-400 fill-pink-400" />
        </FloatingIcon>
      </div>

      {/* Personal Message */}
      <div className="mt-4 p-6 md:p-8 bg-card rounded-3xl shadow-xl border-2 border-primary/20 relative overflow-hidden z-10">
        <div className="absolute top-2 left-2">
          <Heart className="w-4 h-4 text-pink-300 fill-pink-300" />
        </div>
        <div className="absolute top-2 right-2">
          <Heart className="w-4 h-4 text-pink-300 fill-pink-300" />
        </div>
        <div className="absolute bottom-2 left-2">
          <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
        </div>
        <div className="absolute bottom-2 right-2">
          <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
        </div>
        
        <p className="text-base md:text-lg text-card-foreground font-medium leading-relaxed text-pretty" dir="auto">
          Happy birthday rou7i, inchallah kol 3am w tt b5ir ye a7le Hedil fik ye tounes, new chapter, inchallah ikounlk 3am behy w t7a9i9i fih kol ma t7bih fi 7eyatk.
        </p>
        
        <p className="mt-4 text-base md:text-lg text-card-foreground font-medium leading-relaxed text-pretty" dir="auto">
          9ebal 16 sena l teli w fi nafs hethe el nehar tewldt w7de behya w mezyana 3l le5r esmhe Hedil w ana far7ane barche l 3indi tofla kifhe fi 7eyati, tt berasmi n3ma mn rabi liye, rabi i5alik liye w l 3ayltk w inchallah rabi idawm 3chretna.
        </p>
        
        <div className="mt-6 pt-4 border-t border-primary/20">
          <p className="text-lg md:text-xl text-primary font-bold">
            Enjoy your 16 sweetie
          </p>
          <p className="text-base md:text-lg text-muted-foreground mt-1">
            Enjoy your day also because you deserve all the best rou7i
          </p>
        </div>
      </div>

      {/* More decorations at bottom */}
      <div className="flex items-center justify-center gap-3 mt-4 relative z-10">
        <PartyPopper className="w-6 h-6 text-purple-500 animate-bounce" />
        <Gift className="w-6 h-6 text-pink-500 animate-bounce" style={{ animationDelay: '0.1s' }} />
        <Cake className="w-6 h-6 text-amber-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
        <Gift className="w-6 h-6 text-purple-500 animate-bounce" style={{ animationDelay: '0.3s' }} />
        <PartyPopper className="w-6 h-6 text-pink-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
      </div>

      {/* Signature */}
      <div className="mt-8 relative z-10">
        <p className="text-lg md:text-xl font-semibold text-primary italic">
          from Alaa Nemri
        </p>
      </div>
    </div>
  )
}

function FloatingIcon({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  return (
    <div
      className="animate-bounce"
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}

function Balloon({ index }: { index: number }) {
  const colors = [
    "bg-pink-400",
    "bg-purple-400", 
    "bg-amber-400",
    "bg-red-400",
    "bg-blue-400",
    "bg-green-400",
    "bg-rose-400",
    "bg-indigo-400",
  ]
  
  const color = colors[index % colors.length]
  const left = `${(index * 5.2) % 100}%`
  const animationDelay = `${index * 0.3}s`
  const size = index % 3 === 0 ? "w-10 h-12 md:w-12 md:h-14" : index % 3 === 1 ? "w-8 h-10 md:w-10 md:h-12" : "w-6 h-8 md:w-8 md:h-10"
  
  return (
    <div
      className={`absolute bottom-0 ${size} ${color} rounded-full opacity-70 animate-float`}
      style={{
        left,
        animationDelay,
        animationDuration: `${5 + (index % 4)}s`,
      }}
    >
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-10 bg-gray-400" />
    </div>
  )
}
