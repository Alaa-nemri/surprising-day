"use client"

import { Gift, Sparkles, Heart, Star } from "lucide-react"

interface GiftsScreenProps {
  giftsOpened: boolean[]
  onGiftOpen: (index: number) => void
}

const giftContents = [
  {
    title: "Sweet Message",
    message: "You are the most amazing friend anyone could ask for. Your smile lights up every room, and your kindness knows no bounds!",
    icon: Heart,
    color: "from-pink-400 to-rose-500",
  },
  {
    title: "Fun Fact About You",
    message: "Did you know? Every time you laugh, someone somewhere in the world gets a little bit happier. That's the Two effect!",
    icon: Star,
    color: "from-amber-400 to-orange-500",
  },
  {
    title: "Inside Joke",
    message: "Remember that one time... you know the one! Yeah, that still cracks me up every single time I think about it!",
    icon: Sparkles,
    color: "from-purple-400 to-indigo-500",
  },
]

export function GiftsScreen({ giftsOpened, onGiftOpen }: GiftsScreenProps) {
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
        {giftContents.map((gift, index) => (
          <button
            key={index}
            onClick={() => !giftsOpened[index] && onGiftOpen(index)}
            disabled={giftsOpened[index]}
            className={`relative group transition-all duration-500 ${
              giftsOpened[index] ? "" : "hover:scale-105 cursor-pointer"
            }`}
          >
            {!giftsOpened[index] ? (
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 shadow-xl flex flex-col items-center gap-4 min-h-[200px] justify-center">
                <div className="relative">
                  <Gift className="w-20 h-20 text-primary-foreground" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce">
                    <span className="text-accent-foreground font-bold">?</span>
                  </div>
                </div>
                <p className="text-primary-foreground font-semibold">
                  Gift #{index + 1}
                </p>
                <div className="absolute inset-0 rounded-2xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ) : (
              <div
                className={`bg-gradient-to-br ${gift.color} rounded-2xl p-6 shadow-xl flex flex-col items-center gap-4 min-h-[200px] animate-in zoom-in-50 duration-500`}
              >
                <gift.icon className="w-12 h-12 text-white" />
                <h3 className="text-xl font-bold text-white">{gift.title}</h3>
                <p className="text-white/90 text-center text-sm leading-relaxed">
                  {gift.message}
                </p>
              </div>
            )}
          </button>
        ))}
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
