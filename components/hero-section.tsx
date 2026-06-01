"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Droplets, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Pre-generate fixed drops to avoid hydration mismatch
const drops = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  width: 10 + (i * 2.3) % 40,
  height: 10 + (i * 3.1) % 40,
  left: (i * 17.3) % 100,
  duration: 5 + (i * 0.7) % 5,
  delay: (i * 0.5) % 5,
}))

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
      {/* Animated water drops background */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted && drops.map((drop) => (
          <motion.div
            key={drop.id}
            className="absolute rounded-full bg-primary/20"
            style={{
              width: drop.width,
              height: drop.height,
              left: `${drop.left}%`,
              top: -50,
            }}
            animate={{
              y: ["0vh", "110vh"],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: drop.duration,
              repeat: Infinity,
              delay: drop.delay,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container relative mx-auto flex min-h-[90vh] flex-col items-center justify-center px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-primary shadow-2xl shadow-primary/30"
        >
          <Droplets className="h-16 w-16 text-primary-foreground" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="text-primary">Água:</span> A Vida em
          <br />
          <span className="text-secondary">Nossas Mãos</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          Descubra a importância da água para nossa comunidade rural,
          para a agricultura e aprenda como podemos proteger esse tesouro precioso.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Button asChild size="lg" className="gap-2 rounded-full">
            <Link href="#origem">
              <Droplets className="h-5 w-5" />
              Explorar
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 rounded-full">
            <Link href="#quiz">
              Testar Conhecimento
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown className="h-8 w-8 text-primary/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
