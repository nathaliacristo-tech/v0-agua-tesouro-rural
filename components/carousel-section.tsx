"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    title: "Nascentes e Rios",
    description: "As nascentes são o berço dos nossos rios. Protegê-las é garantir água limpa para todos.",
    image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200&h=600&fit=crop",
    color: "from-blue-600/80",
  },
  {
    id: 2,
    title: "Irrigação Sustentável",
    description: "Sistemas de irrigação por gotejamento economizam até 70% da água na agricultura.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&h=600&fit=crop",
    color: "from-green-600/80",
  },
  {
    id: 3,
    title: "Cisternas",
    description: "Captar água da chuva é uma forma inteligente de aproveitar os recursos naturais.",
    image: "https://images.unsplash.com/photo-1468421870903-4df1664ac249?w=1200&h=600&fit=crop",
    color: "from-cyan-600/80",
  },
  {
    id: 4,
    title: "Mata Ciliar",
    description: "A vegetação nas margens dos rios protege contra erosão e mantém a água limpa.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=600&fit=crop",
    color: "from-emerald-600/80",
  },
]

export function CarouselSection() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent((current - 1 + slides.length) % slides.length)
  const next = () => setCurrent((current + 1) % slides.length)

  return (
    <section className="relative h-[500px] w-full overflow-hidden md:h-[600px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${slides[current].color} to-transparent`} />
          
          <div className="container relative mx-auto flex h-full flex-col justify-end px-4 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <span className="mb-2 inline-block rounded-full bg-primary-foreground/20 px-4 py-1 text-sm font-medium text-primary-foreground backdrop-blur-sm">
                {current + 1} / {slides.length}
              </span>
              <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-5xl">
                {slides[current].title}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-primary-foreground/90 md:text-xl">
                {slides[current].description}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all ${
              index === current ? "w-8 bg-primary-foreground" : "w-2 bg-primary-foreground/50"
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/30"
        onClick={prev}
        aria-label="Slide anterior"
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/30"
        onClick={next}
        aria-label="Próximo slide"
      >
        <ChevronRight className="h-6 w-6" />
      </Button>
    </section>
  )
}
