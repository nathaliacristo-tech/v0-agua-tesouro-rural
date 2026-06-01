"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Home, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const pages = [
  {
    id: 1,
    title: "O Nascimento de Gota",
    panels: [
      {
        image: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)",
        character: "💧",
        text: "Era uma vez, lá no alto das montanhas de Apucarana, uma pequena nascente onde vivia Gota, uma gotinha de água muito especial...",
        position: "center",
      },
    ],
  },
  {
    id: 2,
    title: "A Jornada Começa",
    panels: [
      {
        image: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
        character: "🌿",
        text: "Gota vivia protegida pela mata ciliar, cercada de árvores e plantas que a mantinham limpa e fresca.",
        position: "left",
      },
      {
        image: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
        character: "☀️",
        text: "Certo dia, o sol brilhou forte e Gota sentiu um chamado... era hora de sua grande aventura!",
        position: "right",
      },
    ],
  },
  {
    id: 3,
    title: "Subindo ao Céu",
    panels: [
      {
        image: "linear-gradient(135deg, #a5b4fc 0%, #818cf8 100%)",
        character: "💧➡️💨",
        text: "Com o calor do sol, Gota se transformou em vapor e começou a subir, subir, subir para o céu azul!",
        position: "center",
      },
      {
        image: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)",
        character: "☁️",
        text: "- Olá, Gota! Bem-vinda à nuvem! - disse uma nuvem amiga. - Aqui nos juntamos para fazer chover!",
        position: "center",
      },
    ],
  },
  {
    id: 4,
    title: "A Chuva Abençoada",
    panels: [
      {
        image: "linear-gradient(135deg, #64748b 0%, #475569 100%)",
        character: "🌧️",
        text: "Quando a nuvem ficou pesada, Gota e suas amigas desceram juntas em uma chuva refrescante!",
        position: "left",
      },
      {
        image: "linear-gradient(135deg, #86efac 0%, #4ade80 100%)",
        character: "🌱",
        text: "A chuva caiu nas plantações e as plantas agradeceram: - Obrigada, Gota! Precisávamos de você!",
        position: "right",
      },
    ],
  },
  {
    id: 5,
    title: "Perigo no Caminho",
    panels: [
      {
        image: "linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)",
        character: "🏭",
        text: "Mas nem tudo eram flores... Gota viu rios sujos, lixo jogado e ficou muito triste.",
        position: "center",
      },
      {
        image: "linear-gradient(135deg, #fde047 0%, #facc15 100%)",
        character: "😢",
        text: "- Por que fazem isso? - chorou Gota. - A água é vida! Precisamos dela para tudo!",
        position: "center",
      },
    ],
  },
  {
    id: 6,
    title: "Os Heróis da Água",
    panels: [
      {
        image: "linear-gradient(135deg, #a3e635 0%, #65a30d 100%)",
        character: "👧👦",
        text: "Então, apareceram os alunos do Colégio Godomá! Eles estavam limpando o rio e plantando árvores!",
        position: "left",
      },
      {
        image: "linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)",
        character: "🌳",
        text: "- Vamos proteger nossa água! - disseram as crianças. - Cada gota é preciosa!",
        position: "right",
      },
    ],
  },
  {
    id: 7,
    title: "De Volta para Casa",
    panels: [
      {
        image: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)",
        character: "💧✨",
        text: "Feliz e limpa novamente, Gota voltou para sua nascente, pronta para uma nova jornada pelo ciclo da água!",
        position: "center",
      },
    ],
  },
  {
    id: 8,
    title: "A Mensagem de Gota",
    panels: [
      {
        image: "linear-gradient(135deg, #34d399 0%, #10b981 100%)",
        character: "💧💚",
        text: "- Lembrem-se, amigos: economizem água, protejam os rios e cuidem da natureza. Juntos, podemos fazer a diferença!",
        position: "center",
        isSpecial: true,
      },
    ],
  },
]

export default function HQPage() {
  const [currentPage, setCurrentPage] = useState(0)

  const prev = () => setCurrentPage((p) => Math.max(0, p - 1))
  const next = () => setCurrentPage((p) => Math.min(pages.length - 1, p + 1))

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/80">
            <Home className="h-5 w-5" />
            <span className="font-medium">Voltar</span>
          </Link>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-foreground">A Jornada de Gota</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {currentPage + 1}/{pages.length}
          </span>
        </div>
      </header>

      {/* Comic Content */}
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mx-auto max-w-4xl">
              {/* Page Title */}
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 text-center font-display text-3xl font-bold text-foreground md:text-4xl"
              >
                {pages[currentPage].title}
              </motion.h1>

              {/* Panels */}
              <div className={`grid gap-6 ${pages[currentPage].panels.length > 1 ? "md:grid-cols-2" : ""}`}>
                {pages[currentPage].panels.map((panel, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className={`overflow-hidden rounded-2xl border-4 border-foreground/20 shadow-xl ${
                      pages[currentPage].panels.length === 1 ? "mx-auto max-w-2xl" : ""
                    }`}
                  >
                    {/* Panel Image Area */}
                    <div
                      className="relative flex min-h-[250px] items-center justify-center p-8 md:min-h-[300px]"
                      style={{ background: panel.image }}
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.3 }}
                        className="text-8xl md:text-9xl"
                      >
                        {panel.character}
                      </motion.span>
                    </div>

                    {/* Speech Bubble */}
                    <div className={`relative bg-card p-6 ${panel.isSpecial ? "bg-primary/10" : ""}`}>
                      <div
                        className={`absolute -top-4 ${
                          panel.position === "left"
                            ? "left-8"
                            : panel.position === "right"
                            ? "right-8"
                            : "left-1/2 -translate-x-1/2"
                        } h-8 w-8 rotate-45 bg-card`}
                      />
                      <p className={`relative text-center font-medium text-foreground ${panel.isSpecial ? "text-lg" : ""}`}>
                        {panel.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={prev}
            disabled={currentPage === 0}
            className="gap-2"
          >
            <ChevronLeft className="h-5 w-5" />
            Anterior
          </Button>

          <div className="flex gap-2">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentPage
                    ? "w-8 bg-primary"
                    : "w-3 bg-border hover:bg-primary/50"
                }`}
                aria-label={`Página ${index + 1}`}
              />
            ))}
          </div>

          <Button
            size="lg"
            onClick={next}
            disabled={currentPage === pages.length - 1}
            className="gap-2"
          >
            Próxima
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* End Message */}
        {currentPage === pages.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 text-center"
          >
            <p className="text-lg text-muted-foreground">
              Fim da história! Agora é sua vez de ser um herói da água! 💧
            </p>
            <Button asChild className="mt-4" variant="outline">
              <Link href="/#quiz">Teste seus conhecimentos no Quiz!</Link>
            </Button>
          </motion.div>
        )}
      </main>
    </div>
  )
}
