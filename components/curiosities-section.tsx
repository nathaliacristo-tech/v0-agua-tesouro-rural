"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Lightbulb, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

const curiosities = [
  {
    fact: "O corpo humano é composto por cerca de 60% de água.",
    emoji: "💧",
  },
  {
    fact: "Uma pessoa precisa beber em média 2 litros de água por dia.",
    emoji: "🥤",
  },
  {
    fact: "Apenas 3% da água do planeta é doce, e só 1% está disponível para consumo.",
    emoji: "🌍",
  },
  {
    fact: "Um vazamento de uma gota por segundo pode desperdiçar mais de 10 mil litros por ano!",
    emoji: "💦",
  },
  {
    fact: "A água leva cerca de 9 dias para evaporar dos oceanos e cair como chuva.",
    emoji: "☁️",
  },
  {
    fact: "O Brasil possui 12% de toda a água doce do planeta.",
    emoji: "🇧🇷",
  },
  {
    fact: "Uma torneira aberta gasta de 12 a 20 litros de água por minuto.",
    emoji: "🚰",
  },
  {
    fact: "A água pode ser encontrada em 3 estados: sólido, líquido e gasoso.",
    emoji: "❄️",
  },
  {
    fact: "Apucarana está localizada na bacia hidrográfica do Rio Pirapó.",
    emoji: "🏞️",
  },
  {
    fact: "Para produzir 1 kg de carne bovina são necessários cerca de 15 mil litros de água.",
    emoji: "🐄",
  },
]

export function CuriositiesSection() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % curiosities.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isAutoPlay])

  const nextCuriosity = () => {
    setIsAutoPlay(false)
    setCurrent((prev) => (prev + 1) % curiosities.length)
  }

  return (
    <section className="bg-muted/50 py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Sabia?
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Curiosidades sobre a Água
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <div className="relative min-h-[200px] overflow-hidden rounded-3xl bg-card p-8 shadow-lg md:p-12">
            <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Lightbulb className="h-5 w-5 text-primary" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center"
              >
                <span className="text-6xl">{curiosities[current].emoji}</span>
                <p className="mt-6 font-display text-xl font-medium text-foreground md:text-2xl">
                  {curiosities[current].fact}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="flex gap-1">
                {curiosities.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setIsAutoPlay(false)
                      setCurrent(index)
                    }}
                    className={`h-2 rounded-full transition-all ${
                      index === current ? "w-6 bg-primary" : "w-2 bg-border hover:bg-primary/50"
                    }`}
                    aria-label={`Curiosidade ${index + 1}`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={nextCuriosity}
                className="gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Próxima
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
