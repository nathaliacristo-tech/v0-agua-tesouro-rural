"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const questions = [
  {
    question: "Qual é a principal função da mata ciliar?",
    options: [
      "Decorar as margens dos rios",
      "Proteger os rios contra erosão e poluição",
      "Servir de abrigo para pescadores",
      "Produzir madeira para construção",
    ],
    correct: 1,
    explanation: "A mata ciliar protege as margens dos rios, evita erosão, filtra poluentes e mantém a água limpa. Sem ela, os rios assoreiam e a qualidade da água diminui!",
  },
  {
    question: "Quantos por cento da água do planeta é doce?",
    options: ["50%", "25%", "3%", "10%"],
    correct: 2,
    explanation: "Apenas 3% da água do planeta é doce, e só 1% está acessível para consumo. Por isso devemos economizar cada gota!",
  },
  {
    question: "Qual atividade consome mais água no Brasil?",
    options: ["Indústria", "Uso doméstico", "Agricultura", "Lazer"],
    correct: 2,
    explanation: "A agricultura consome cerca de 70% da água utilizada no Brasil, principalmente para irrigação de plantações.",
  },
  {
    question: "O que acontece na evaporação?",
    options: [
      "A água congela",
      "A água se transforma em vapor pelo calor",
      "A água cai como chuva",
      "A água entra no solo",
    ],
    correct: 1,
    explanation: "Na evaporação, o calor do sol transforma a água líquida em vapor, que sobe para a atmosfera e forma as nuvens.",
  },
  {
    question: "Qual destas ações polui a água?",
    options: [
      "Plantar árvores perto de rios",
      "Jogar lixo e óleo no solo",
      "Usar irrigação por gotejamento",
      "Captar água da chuva",
    ],
    correct: 1,
    explanation: "O lixo e o óleo jogados no solo podem contaminar os lençóis freáticos e rios, prejudicando toda a cadeia de vida aquática e a qualidade da água que consumimos.",
  },
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return
    setSelectedAnswer(index)
    setShowExplanation(true)
    if (index === questions[currentQuestion].correct) {
      setScore((prev) => prev + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setFinished(false)
  }

  const isCorrect = selectedAnswer === questions[currentQuestion].correct

  return (
    <section id="quiz" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-secondary/20 px-4 py-2 text-sm font-medium text-secondary">
            Teste seus conhecimentos
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-foreground md:text-4xl">
            Quiz da Água
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Responda às perguntas e veja quanto você aprendeu sobre a conservação da água!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-2xl"
        >
          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card className="overflow-hidden border-2">
                  <div className="bg-primary/10 px-6 py-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">
                        Pergunta {currentQuestion + 1} de {questions.length}
                      </span>
                      <span className="rounded-full bg-primary px-3 py-1 text-sm font-bold text-primary-foreground">
                        {score} pontos
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-primary/20">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      />
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {questions[currentQuestion].question}
                    </h3>

                    <div className="mt-6 space-y-3">
                      {questions[currentQuestion].options.map((option, index) => {
                        const isSelected = selectedAnswer === index
                        const isCorrectAnswer = index === questions[currentQuestion].correct
                        let buttonClass = "w-full justify-start text-left h-auto py-4 px-4"
                        
                        if (showExplanation) {
                          if (isCorrectAnswer) {
                            buttonClass += " bg-emerald-100 border-emerald-500 text-emerald-700 hover:bg-emerald-100"
                          } else if (isSelected && !isCorrectAnswer) {
                            buttonClass += " bg-red-100 border-red-500 text-red-700 hover:bg-red-100"
                          }
                        }

                        return (
                          <Button
                            key={index}
                            variant="outline"
                            className={buttonClass}
                            onClick={() => handleAnswer(index)}
                            disabled={showExplanation}
                          >
                            <span className="mr-3 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary">
                              {String.fromCharCode(65 + index)}
                            </span>
                            <span className="flex-1">{option}</span>
                            {showExplanation && isCorrectAnswer && (
                              <CheckCircle className="ml-2 h-5 w-5 text-emerald-600" />
                            )}
                            {showExplanation && isSelected && !isCorrectAnswer && (
                              <XCircle className="ml-2 h-5 w-5 text-red-600" />
                            )}
                          </Button>
                        )
                      })}
                    </div>

                    {showExplanation && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-6 rounded-xl p-4 ${
                          isCorrect ? "bg-emerald-50" : "bg-amber-50"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {isCorrect ? (
                            <CheckCircle className="h-6 w-6 flex-shrink-0 text-emerald-600" />
                          ) : (
                            <XCircle className="h-6 w-6 flex-shrink-0 text-amber-600" />
                          )}
                          <div>
                            <p className={`font-semibold ${isCorrect ? "text-emerald-700" : "text-amber-700"}`}>
                              {isCorrect ? "Muito bem! Você acertou!" : "Ops! Não foi dessa vez."}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {questions[currentQuestion].explanation}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {showExplanation && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 flex justify-end"
                      >
                        <Button onClick={nextQuestion} className="gap-2">
                          {currentQuestion < questions.length - 1 ? (
                            <>
                              Próxima <ArrowRight className="h-4 w-4" />
                            </>
                          ) : (
                            <>
                              Ver Resultado <Trophy className="h-4 w-4" />
                            </>
                          )}
                        </Button>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <Card className="overflow-hidden border-2 border-primary">
                  <div className="bg-gradient-to-r from-primary to-secondary p-8 text-center text-primary-foreground">
                    <Trophy className="mx-auto h-16 w-16" />
                    <h3 className="mt-4 font-display text-3xl font-bold">
                      Parabéns!
                    </h3>
                    <p className="mt-2 text-primary-foreground/80">
                      Você completou o Quiz da Água
                    </p>
                  </div>
                  <CardContent className="p-8 text-center">
                    <div className="mb-6">
                      <span className="font-display text-6xl font-bold text-primary">
                        {score}
                      </span>
                      <span className="text-2xl text-muted-foreground">
                        /{questions.length}
                      </span>
                    </div>
                    <p className="text-lg text-muted-foreground">
                      {score === questions.length
                        ? "Perfeito! Você é um verdadeiro guardião da água! 💧"
                        : score >= questions.length / 2
                        ? "Muito bom! Você sabe bastante sobre conservação da água!"
                        : "Continue estudando! Cada gota de conhecimento faz diferença!"}
                    </p>
                    <Button onClick={restart} className="mt-6 gap-2">
                      <RotateCcw className="h-4 w-4" />
                      Jogar Novamente
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
