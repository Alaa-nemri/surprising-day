"use client"

import { Cake, Heart, PartyPopper, Sparkles, Star } from "lucide-react"

export function CelebrationScreen() {
  return (
    <div className="flex flex-col items-center gap-8 text-center px-4">
      <div className="relative">
        <Cake className="w-24 h-24 text-primary animate-bounce" />
        <Sparkles className="absolute -top-2 -right-2 w-8 h-8 text-accent animate-spin" />
        <Sparkles className="absolute -top-2 -left-2 w-8 h-8 text-accent animate-spin" />
      </div>

      <div className="space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground animate-pulse">
          Happy Birthday, Two!
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-md">
          Wishing you the most amazing birthday filled with joy, laughter, and all the love in the world!
        </p>
      </div>

      <div className="flex gap-4 items-center justify-center flex-wrap">
        <FloatingIcon>
          <Heart className="w-8 h-8 text-pink-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.2}>
          <Star className="w-8 h-8 text-amber-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.4}>
          <PartyPopper className="w-8 h-8 text-purple-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.6}>
          <Heart className="w-8 h-8 text-pink-500" />
        </FloatingIcon>
        <FloatingIcon delay={0.8}>
          <Star className="w-8 h-8 text-amber-500" />
        </FloatingIcon>
      </div>

      <div className="mt-8 p-6 bg-card rounded-2xl shadow-xl max-w-md border border-border">
        <p className="text-lg text-card-foreground font-medium leading-relaxed">
          You mean the world to me, and I hope this day brings you as much happiness as you bring to everyone around you. Here&apos;s to another year of adventures, laughter, and unforgettable memories together!
        </p>
        <p className="mt-4 text-primary font-bold text-xl">
          With all my love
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
